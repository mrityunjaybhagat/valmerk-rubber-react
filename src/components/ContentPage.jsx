import PageHero from './PageHero'
export default function ContentPage({title,children}) {
  return <><PageHero title={title} plain/><article className="container content-page">{children}</article></>
}
