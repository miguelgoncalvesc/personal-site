import { visit } from "unist-util-visit";

// Links written in a post open in a new tab. In-page anchors and mail/phone links don't.
export function remarkLinksNewTab() {
  return (tree) => {
    visit(tree, ["link", "linkReference"], (node) => {
      if (/^(#|mailto:|tel:)/i.test(node.url ?? "")) return;
      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, target: "_blank", rel: "noopener" },
      };
    });
  };
}
