import styles from './FigmaComponent.module.css';

const imgSection = "https://www.figma.com/api/mcp/asset/064e098a-9f53-4f48-998c-9370bacccdd7";
const img = "https://www.figma.com/api/mcp/asset/64110b0e-145e-4a50-a509-3c8c780bbb69";
const img1 = "https://www.figma.com/api/mcp/asset/60cb3208-51dd-4d95-97d0-dff5b755a9b6";
const img2 = "https://www.figma.com/api/mcp/asset/410d3e3d-5327-4bc4-99b2-7576fdd9c4cd";
const img3 = "https://www.figma.com/api/mcp/asset/0bd59030-de66-4c3f-a7d8-af3f0346ee82";
const img4 = "https://www.figma.com/api/mcp/asset/bddb2b0e-229d-4962-9b93-7946c7fc612c";
const img5 = "https://www.figma.com/api/mcp/asset/26040e16-d438-46bd-972d-034b54c83c3b";

type TextLinkListItemProps = {
  className?: string;
  text?: string;
};

function TextLinkListItem({ className, text = "List item" }: TextLinkListItemProps) {
  return (
    <div className={`${styles.textLinkListItem} ${className || ''}`} data-name="Text Link List Item" data-node-id="1:386">
      <div className={styles.textLinkListItemText}>
        <p>{text}</p>
      </div>
    </div>
  );
}

type TextStrongProps = {
  className?: string;
  text?: string;
};

function TextStrong({ className, text = "Text Strong" }: TextStrongProps) {
  return (
    <div className={`${styles.textStrong} ${className || ''}`} data-name="Text Strong" data-node-id="1:384">
      <p className={styles.textStrongP}>{text}</p>
    </div>
  );
}

type TextLinkListProps = {
  className?: string;
  hasTitle?: boolean;
  density?: "Default" | "Tight";
};

function TextLinkList({ className, hasTitle = true, density: _density = "Default" }: TextLinkListProps) {
  return (
    <div className={`${styles.textLinkList} ${className || ''}`} data-name="Density=Default" data-node-id="1:390">
      {hasTitle && (
        <div className={styles.textLinkListTitle} data-name="Title" data-node-id="1:392">
          <TextStrong className={styles.textLinkListTitleStrong} />
        </div>
      )}
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
      <TextLinkListItem className={styles.textLinkListItemSmall} />
    </div>
  );
}

type TextContentTitleProps = {
  className?: string;
  subtitle?: string;
  hasSubtitle?: boolean;
  title?: string;
  align?: "Center";
};

function TextContentTitle({ className, subtitle = "Subtitle", hasSubtitle = true, title = "Title", align: _align = "Center" }: TextContentTitleProps) {
  return (
    <div className={`${styles.textContentTitle} ${className || ''}`} data-name="Align=Center" data-node-id="1:356">
      <p className={styles.textContentTitleH1}>{title}</p>
      {hasSubtitle && (
        <div className={styles.textContentSubtitle}>
          <p>{subtitle}</p>
        </div>
      )}
    </div>
  );
}

type HeaderAuthProps = {
  className?: string;
  state?: "Logged Out";
};

function HeaderAuth({ className, state: _state = "Logged Out" }: HeaderAuthProps) {
  return (
    <div className={`${styles.headerAuth} ${className || ''}`} data-name="State=Logged Out" data-node-id="1:288">
      <div className={styles.buttonSecondary} data-name="Button" data-node-id="1:291">
        <div className={styles.buttonContent}>
          <p>Sign in</p>
        </div>
      </div>
      <div className={styles.buttonPrimary} data-name="Button" data-node-id="1:292">
        <div className={styles.buttonContent}>
          <p>Register</p>
        </div>
      </div>
    </div>
  );
}

type NavigationPillProps = {
  className?: string;
  label?: string;
  state?: "Default" | "Active";
};

function NavigationPill({ className, label = "Link", state = "Default" }: NavigationPillProps) {
  if (state === "Active") {
    return (
      <div className={`${styles.navigationPillActive} ${className || ''}`} data-name="State=Active" data-node-id="1:116">
        <div className={styles.navigationPillText}>
          <p>{label}</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`${styles.navigationPill} ${className || ''}`} data-name="State=Default" data-node-id="1:117">
      <div className={styles.navigationPillText}>
        <p>{label}</p>
      </div>
    </div>
  );
}

type NavigationPillListProps = {
  className?: string;
  link6?: boolean;
  link2?: boolean;
  link5?: boolean;
  link4?: boolean;
  link3?: boolean;
  link1?: boolean;
  link7?: boolean;
  direction?: "Row" | "Column";
};

function NavigationPillList({ className, link6 = true, link2 = true, link5 = true, link4 = true, link3 = true, link1 = true, link7 = true, direction: _direction = "Row" }: NavigationPillListProps) {
  return (
    <div className={`${styles.navigationPillList} ${className || ''}`} data-name="Direction=Row" data-node-id="1:123">
      {link1 && <NavigationPill state="Active" className={styles.navigationPillItem} />}
      {link2 && <NavigationPill className={styles.navigationPillItem} />}
      {link3 && <NavigationPill className={styles.navigationPillItem} />}
      {link4 && <NavigationPill className={styles.navigationPillItem} />}
      {link5 && <NavigationPill className={styles.navigationPillItem} />}
      {link6 && <NavigationPill className={styles.navigationPillItem} />}
      {link7 && <NavigationPill className={styles.navigationPillItem} />}
    </div>
  );
}

export default function ExamplesArticle() {
  return (
    <div className={styles.container} data-name="Examples/Article" data-node-id="1:800">
      {/* Header */}
      <div className={styles.header} data-name="Header" data-node-id="1:801">
        <div className={styles.headerContent}>
          <div className={styles.headerBlock} data-name="Block" data-node-id="I1:801;2299:23057">
            <div className={styles.logo} data-name="Figma" data-node-id="I1:801;189:26921">
              <div className={styles.logoInner}>
                <img alt="Figma Logo" src={img} />
              </div>
            </div>
          </div>
          <NavigationPillList className={styles.headerNav} />
          <HeaderAuth className={styles.headerAuthWrapper} />
        </div>
      </div>

      {/* Hero Basic */}
      <div className={styles.hero} data-name="Hero Basic" data-node-id="1:802">
        <TextContentTitle className={styles.heroTitle} />
      </div>

      {/* Section */}
      <div className={styles.section} data-name="Section" data-node-id="1:803">
        <div aria-hidden="true" className={styles.sectionBg}>
          <div className={styles.sectionBgOverlay} />
          <img alt="" src={imgSection} />
        </div>
      </div>

      {/* Panel Image Double 1 */}
      <div className={styles.panelImageDouble} data-name="Panel Image Double" data-node-id="1:804">
        <div className={styles.panelImage} data-name="Image" data-node-id="I1:804;321:8686">
          <div aria-hidden="true" className={styles.imageBg}>
            <div className={styles.imageBgOverlay} />
            <img alt="" src={imgSection} />
          </div>
        </div>
        <div className={styles.panelImage} data-name="Image" data-node-id="I1:804;321:8687">
          <div aria-hidden="true" className={styles.imageBg}>
            <div className={styles.imageBgOverlay} />
            <img alt="" src={imgSection} />
          </div>
        </div>
      </div>

      {/* Panel Image Double 2 */}
      <div className={styles.panelImageDouble} data-name="Panel Image Double" data-node-id="1:805">
        <div className={styles.panelImage} data-name="Image" data-node-id="I1:805;321:8686">
          <div aria-hidden="true" className={styles.imageBg}>
            <div className={styles.imageBgOverlay} />
            <img alt="" src={imgSection} />
          </div>
        </div>
        <div className={styles.panelImage} data-name="Image" data-node-id="I1:805;321:8687">
          <div aria-hidden="true" className={styles.imageBg}>
            <div className={styles.imageBgOverlay} />
            <img alt="" src={imgSection} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer} data-name="Footer" data-node-id="1:806">
        <div className={styles.footerContent}>
          <div className={styles.footerTitle} data-name="Title" data-node-id="I1:806;9640:4285">
            <div className={styles.footerLogo} data-name="Figma" data-node-id="I1:806;189:27064">
              <div className={styles.footerLogoInner}>
                <img alt="Figma Logo" src={img1} />
              </div>
            </div>
            <div className={styles.socialIcons} data-name="Button List" data-node-id="I1:806;78:26377">
              <div className={styles.socialIcon} data-name="X Logo" data-node-id="I1:806;325:12862">
                <img alt="X" src={img2} />
              </div>
              <div className={styles.socialIcon} data-name="Logo Instagram" data-node-id="I1:806;325:12998">
                <img alt="Instagram" src={img3} />
              </div>
              <div className={styles.socialIcon} data-name="Logo YouTube" data-node-id="I1:806;325:13119">
                <img alt="YouTube" src={img4} />
              </div>
              <div className={styles.socialIcon} data-name="LinkedIn" data-node-id="I1:806;325:12716">
                <img alt="LinkedIn" src={img5} />
              </div>
            </div>
          </div>
          <TextLinkList className={styles.footerLinks} />
          <TextLinkList className={styles.footerLinks} />
          <TextLinkList className={styles.footerLinks} />
        </div>
      </div>
    </div>
  );
}
