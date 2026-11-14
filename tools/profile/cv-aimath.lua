function Div(el)
  if el.classes:includes("aimath") and FORMAT:match("latex") then
    table.insert(el.content, 1, pandoc.RawBlock("latex", "\\begin{multicols}{2}\\scriptsize\\raggedright"))
    table.insert(el.content, pandoc.RawBlock("latex", "\\end{multicols}"))
    return el.content
  end
end
