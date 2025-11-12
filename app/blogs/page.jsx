import React from 'react'
import BlogsPage from './components/blogsPage'

export const metadata = {
    title: "AdiVerse | Blogs",
    description: "This page contains all my blogs."
}

export default function page() {
    return (
        <div className='p-4'>
            <BlogsPage />
        </div>
    )
}
