

export const extractTeks = (node : any) : string => {
  if (node?.type === 'hardBreak') return " ";
  if (typeof node?.text === "string") return node.text;
  if (!Array.isArray(node?.content)) return ""

  // Potongan Text dalam satu baris di sambung, antar blog dikasi spasi
  const isInline = node.content.some((child : any) => typeof child?.text  === "string")

  return node.content.map(extractTeks).join(isInline ? "" : " ").replace(/\s+/g, " ").trim()
}
