import { renderToStaticMarkup } from "react-dom/server";
import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("renders an English document around its children", () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <p>hello table</p>
      </RootLayout>,
    );
    expect(html).toContain('<html lang="en"');
    expect(html).toContain("<p>hello table</p>");
  });

  it("names the product Jigjam in the page title", () => {
    expect(String(metadata.title)).toContain("Jigjam");
  });
});
