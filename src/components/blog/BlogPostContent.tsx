import { resolveBlogAsset } from '../../lib/blog';
import { MarkdownContent } from '../content/MarkdownContent';

export function BlogPostContent({content,assetDirectory}:{content:string;assetDirectory:string}){
  return <MarkdownContent content={content} resolveAsset={(source)=>resolveBlogAsset(assetDirectory,source)}/>;
}
