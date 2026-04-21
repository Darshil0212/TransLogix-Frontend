import BlogInfo from "@/components/ui/blogdetails/BlogInfo";
import BlogSidebar from "@/components/ui/blogdetails/BlogSidebar";

import RelatedPost from "@/components/ui/blogdetails/RelatedPost";
import CommonHero from "@/components/ui/commonHero/CommonHero";
import BlogDetailsImg from "@/public/images/blogdetails.png";
import CommentBlog from "@/components/ui/blogdetails/CommentBlog";
const BlogDetails = () => {
  return (
    <div>
      <CommonHero image={BlogDetailsImg} title={"Blog Details"} />
      <div className="container my-20 mx-auto flex gap-10 flex-col px-6 xl:px-10 md:px-10 lg:flex-row lg:justify-start lg:items-start">
        <BlogSidebar />
        <BlogInfo />
      </div>
      <div className="container my-20 mx-auto  px-6  ">
        <RelatedPost />
        <CommentBlog />
      </div>
    </div>
  );
};

export default BlogDetails;
