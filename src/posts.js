const modules=import.meta.glob('./pages/blog/*.md',{eager:true})
export default Object.values(modules).sort((a,b)=>b.frontmatter.date.localeCompare(a.frontmatter.date))
