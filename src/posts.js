import {isEnglish} from './language'
const modules=import.meta.glob('./pages/blog/*.md',{eager:true})
const archive=import.meta.glob('./medium/*.json',{eager:true,import:'default'})
export const medium=Object.values(archive).map(({body,...frontmatter})=>({
  url:'/blog/'+frontmatter.slug+'/',frontmatter,body
}))
const editions=[
  {slug:'entendendo-bigquery',lang:'pt-BR',label:'Português'},
  {slug:'bigquery-internals',lang:'en',label:'English'}
]
for(const {slug} of editions){
  const post=medium.find(item=>item.frontmatter.slug===slug)
  post.frontmatter.editions=editions
}
export const englishPosts = [...Object.values(modules), ...medium]
  .filter(({frontmatter}) => isEnglish(frontmatter.lang))
  .sort((a,b) => b.frontmatter.date.localeCompare(a.frontmatter.date))

const listed=medium.filter(({frontmatter:p})=>!p.editions || p.slug===p.editions[0].slug)
export default [...Object.values(modules),...listed].sort((a,b)=>b.frontmatter.date.localeCompare(a.frontmatter.date))
