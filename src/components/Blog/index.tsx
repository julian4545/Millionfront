import React from 'react';
import BlogCard from '@/components/shared/Blog/blogCard';
import { getAllPosts } from '@/components/utils/markdown';

interface Blog {
    title: string;
    date: string;
    excerpt: string;
    coverImage: string;
    slug: string;
    detail: string;
    tag: string;
}

const BlogList: React.FC = () => {
    // Get all posts and map over them to ensure each field is a string
  
    return (
        <section className='pt-0!'>
            
        </section>
    );
}

export default BlogList;
