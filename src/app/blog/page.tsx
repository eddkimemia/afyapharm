import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { BlogList } from './BlogList';
import { BlogSidebar } from '@/components/blog/BlogSidebar';

export const metadata: Metadata = {
  title: 'Health Blog | Afya Pharmacy Kenya',
  description: 'Read health tips, medicine guides, and wellness advice from Afya Pharmacy Kenya.',
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Afya Pharmacy Health Blog</h1>
        <p className="text-sm text-muted-foreground mt-1">Health tips, medicine guides, and wellness advice for Kenyans</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        <BlogList />
        <BlogSidebar />
      </div>
    </div>
  );
}
