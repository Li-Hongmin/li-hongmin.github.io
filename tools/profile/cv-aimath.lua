function Str(el)
  if FORMAT:match("latex") and el.text:find("∘", 1, true) then
    return pandoc.RawInline("latex", el.text:gsub("∘", "\\ensuremath{\\circ}"))
  end
end

function Div(el)
  if el.classes:includes("aimath") and FORMAT:match("latex") then
    table.insert(el.content, 1, pandoc.RawBlock("latex", "\\begin{multicols}{2}\\scriptsize\\raggedright"))
    table.insert(el.content, pandoc.RawBlock("latex", "\\end{multicols}"))
    return el.content
  end
end
