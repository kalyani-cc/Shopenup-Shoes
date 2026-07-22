import { updateProductsWorkflow } from "@shopenup/shopenup/core-flows";
import { ExecArgs } from "@shopenup/framework/types";
import { ContainerRegistrationKeys } from "@shopenup/framework/utils";

/**
 * Links all products to the shipping profile used by store shipping options.
 *
 * Fixes checkout error:
 * "The cart items require shipping profiles that are not satisfied by the current shipping methods"
 *
 * Run: npx shopenup exec ./src/scripts/link-products-to-shipping-profile.ts
 */
export default async function linkProductsToShippingProfile({
  container,
}: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve("query");

  logger.info("Fetching shipping options and profiles...");

  const { data: shippingOptions } = await query.graph({
    entity: "shipping_option",
    fields: ["id", "name", "provider_id", "shipping_profile_id"],
  });

  if (!shippingOptions?.length) {
    throw new Error(
      "No shipping options found. Create a Shiprocket/manual option in Admin first."
    );
  }

  const profileIds = [
    ...new Set(
      shippingOptions
        .map((option: { shipping_profile_id?: string | null }) =>
          option.shipping_profile_id?.trim()
        )
        .filter(Boolean)
    ),
  ] as string[];

  if (!profileIds.length) {
    throw new Error(
      "Shipping options exist but none have shipping_profile_id set."
    );
  }

  const preferredOption =
    shippingOptions.find(
      (option: { provider_id?: string }) =>
        option.provider_id?.includes("shiprocket")
    ) ?? shippingOptions[0];

  const targetProfileId = preferredOption.shipping_profile_id;

  if (!targetProfileId) {
    throw new Error(
      `Could not resolve shipping profile from option "${preferredOption.name}".`
    );
  }

  logger.info(
    `Using profile ${targetProfileId} from shipping option "${preferredOption.name}" (${preferredOption.provider_id})`
  );

  if (profileIds.length > 1) {
    logger.warn(
      `Multiple shipping profiles found on options: ${profileIds.join(", ")}. Products will be linked only to ${targetProfileId}.`
    );
  }

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "title", "shipping_profile.id"],
  });

  if (!products?.length) {
    logger.warn("No products found.");
    return;
  }

  const productsToUpdate = products.filter(
    (product: { shipping_profile?: { id?: string } | null }) =>
      product.shipping_profile?.id !== targetProfileId
  );

  if (!productsToUpdate.length) {
    logger.info(
      `All ${products.length} products already use shipping profile ${targetProfileId}.`
    );
    return;
  }

  logger.info(
    `Updating ${productsToUpdate.length} of ${products.length} products...`
  );

  await updateProductsWorkflow(container).run({
    input: {
      selector: { id: productsToUpdate.map((product: { id: string }) => product.id) },
      update: { shipping_profile_id: targetProfileId },
    },
  });

  logger.info(
    `Done. Linked ${productsToUpdate.length} products to shipping profile ${targetProfileId}.`
  );
  logger.info("Retry checkout — cart completion should succeed now.");
}
