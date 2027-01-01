import posts from '../posts'
export function GET({site}){
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
 const items=posts.map(({frontmatter:p,url})=>'<item><title>'+escape(p.title)+'</title><link>'+new URL(url,site)+'</link><description>'+escape(p.description ?? p.title)+'</description></item>').join('')
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Matheus Tramontini</title><link>'+site+'</link><description>Tecnologia e IA</description>'+items+'</channel></rss>')
}
