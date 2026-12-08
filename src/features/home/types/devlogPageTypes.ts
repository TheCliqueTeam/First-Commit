export type DevlogPageCategory="technical"|"bug-fix"|"learn" ;
export type DevlogPageFilter="all" | DevlogPageCategory;
export interface DevlogPagePost{
    id:string;
    slug:string;
    title:string;
    date:string;
    summary:string;
    category:DevlogPageCategory;
    authorName:string;
    authorImage:string;
    
}