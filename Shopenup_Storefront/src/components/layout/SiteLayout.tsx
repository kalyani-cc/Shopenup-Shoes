import Header from "./Header";
import Footer from "./Footer";
import HeaderSideActions from "./HeaderSideActions";
import OffcanvasPanels from "./OffcanvasPanels";
import TemplateScripts from "./TemplateScripts";

type SiteLayoutProps = {
  children: React.ReactNode;
  activePath?: string;
};

export default function SiteLayout({
  children,
  activePath = "/",
}: SiteLayoutProps) {
  return (
    <div className="wrapper site-layout">
      <HeaderSideActions />

      <div className="site-content">
        <Header activePath={activePath} />

        <main className="main-content">{children}</main>

        <Footer />
      </div>

      <OffcanvasPanels />
      <TemplateScripts />
    </div>
  );
}
