const modules=import.meta.glob('./pages/blog/*.md',{eager:true})
const archive=import.meta.glob('./medium/*.json',{eager:true,import:'default'})
export const medium=Object.values(archive).map(({body,...frontmatter})=>({
  url:'/blog/'+frontmatter.slug+'/',frontmatter,body
}))
export default [...Object.values(modules),...medium].sort((a,b)=>b.frontmatter.date.localeCompare(a.frontmatter.date))
