import { redirect } from "next/navigation";

// The homepage is the article index (it lists every post with category
// filters), so /blog has no separate listing of its own. It used to 404,
// which broke any link that trimmed the slug off an article URL.
export default function BlogIndex() {
  redirect("/");
}
