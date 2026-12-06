import { useDevlogPageFilter } from "../../../../hooks/devlogPage/useDevlogPageFilter"; 
import {DevlogPageFilters} from "./DevlogPageFilters"; 
import DevlogPageList from "./DevlogPageList"; 
import DevlogPageTitle from "./DevlogPageTitle"; 
import { devlogPagePosts } from "./devlogPageData"; 
import "../../../../styles/homepage/devlog-page/devlogPage.css"; 

export default function DevlogPageSection(){
  const { filter, setFilter, filteredPosts } = useDevlogPageFilter(devlogPagePosts);

  return (
    <section className="devlog-page-section">
      <div className="devlog-page-header">
        <DevlogPageTitle />
        <DevlogPageFilters
          activeFilter={filter} 
          total={devlogPagePosts.length} 
          onChange={setFilter}
        />
      </div>
      <DevlogPageList posts={filteredPosts} />
    </section>
  );
}