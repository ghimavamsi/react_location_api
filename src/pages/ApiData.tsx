import { useEffect, useState } from "react";

type Post = {
    id: number;
    title: string;
    body: string;
}
const ApiData = () => {
    const [posts, setposts] = useState<Post[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then((data: Post[]) => setposts(data));
    }, []);

    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = posts.slice(start, start + itemsPerPage);

    const totalPages = Math.ceil(posts.length / itemsPerPage);

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Posts </h2>

            {/* Items */}
            <ul className="list-group mb-4">
                {pageItems.map((post) => (
                    <li key={post.id} className="list-group-item">
                        <h5>{post.id}. {post.title}</h5>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>

            {/* Pagination */}
            <nav>
                <ul className="pagination">
                    {/* Prev */}
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button
                            className="page-link"
                            onClick={() => setCurrentPage((p) => p - 1)}
                        >
                            Prev
                        </button>
                    </li>

                    {/* Page Numbers */}


                    {/* Next */}
                    <li
                        className={`page-item ${currentPage === totalPages ? "disabled" : ""
                            }`}
                    >
                        <button
                            className="page-link"
                            onClick={() => setCurrentPage((p) => p + 1)}
                        >
                            Next
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default ApiData