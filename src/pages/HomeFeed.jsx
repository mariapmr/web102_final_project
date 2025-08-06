import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Link } from 'react-router-dom';

const HomeFeed = () => {
    const [posts, setPosts] = useState([]);

    const [sort, setSort] = useState('created_at');

    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchPosts = async () => {
            let query = supabase
                .from('posts')
                .select('*')
                .order(sort, { ascending: sort === 'created_at' });

            if (search) {
                query = query.ilike('title', `%${search}`);
            }

            const { data, error } = await query;

            console.log(error);

            setPosts(data || []);
        };

        fetchPosts();
    }, [sort, search]);

    return (
        <div>
            <div>
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder='Search by title...'
                />

                <button onClick={() => setSort('created_at')}>Sort by Date</button>

                <button onClick={() => setSort('upvotes')}>Sort by Upvotes</button>

                <Link to='/create'><button>Create New Post</button></Link>
            </div>

            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <Link to={`/post/${post.id}`}>
                            <h2>{post.title}</h2>

                            <span>{new Date(post.created_at).toLocaleString()}</span>

                            <span>Upvotes: {post.upvotes}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default HomeFeed;