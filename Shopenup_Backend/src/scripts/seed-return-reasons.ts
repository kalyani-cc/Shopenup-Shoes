import { createReturnReasonsWorkflow } from "@shopenup/shopenup/core-flows";
import { ExecArgs, IOrderModuleService } from "@shopenup/framework/types";
import { ContainerRegistrationKeys, Modules } from "@shopenup/framework/utils";

const DEFAULT_RETURN_REASONS = [
  {
    value: "wrong_size",
    label: "Wrong Size",
    description: "The shoe size does not fit",
  },
  {
    value: "damaged",
    label: "Damaged / Defective",
    description: "Product arrived damaged or defective",
  },
  {
    value: "not_as_described",
    label: "Not as Described",
    description: "Product differs from the listing",
  },
  {
    value: "wrong_item",
    label: "Wrong Item Received",
    description: "Received a different product than ordered",
  },
  {
    value: "changed_mind",
    label: "Changed My Mind",
    description: "No longer want the product",
  },
];

export default async function seedReturnReasons({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const orderModuleService: IOrderModuleService =
    container.resolve(Modules.ORDER);

  const existingReasons = await orderModuleService.listReturnReasons({});

  if (existingReasons.length > 0) {
    logger.info(
      `Return reasons already exist (${existingReasons.length}), skipping seed.`
    );
    return;
  }

  logger.info("Seeding default return reasons...");

  await createReturnReasonsWorkflow(container).run({
    input: {
      data: DEFAULT_RETURN_REASONS,
    },
  });

  logger.info(`Seeded ${DEFAULT_RETURN_REASONS.length} return reasons.`);
}
