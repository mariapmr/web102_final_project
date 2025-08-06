import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useParams, Link, useNavigate } from 'react-router-dom';

const PostPage = () => {
    const { id } = useParams();

    const [post, setPost] = useState(null);

    const [comments, setComments] = useState([]);

    const [commentInput, setCommentInput] = useState('');

    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const { data } = await supabase.from('posts').select('*').eq('id', id).single();

            setPost(data);

            const { data : commentsData } = (await supabase.from('comments').select('*')).eq('post_id', id).order('created_at');

            setComments(commentsData || []);
        };

        fetchData();
    }, [id]);

    const handleUpvote = async () => {
        if (!post) return;

        const { data } = await supabase
            .from('posts')
            .update({ upvotes: post.upvotes + 1 })
            .eq('id', id)
            .single();

        setPost(data);
    };

    const handleDelete = async () => {
        const { error } = await supabase.from('posts').delete().eq('id', id);

        if (!error) navigate('/');
        else setError(error.message);
    };

    const handleComment = async (e) => {
        e.preventDefault();

        if (!commentInput.trim()) return;

        await supabase
            .from('comments')
            .insert([{ post_id: id, content: commentInput }]);

        setComments([...comments, { content: commentInput, created_at: new Date().toISOString() }]);

        setCommentInput('');
    };

    if (!post) return <div>Loading...</div>;

    return (
        <div>
            <h2>{post.title}</h2>

            <span>{new Date(post.create_at).toLocaleString()}</span>

            <div>Upvotes: {post.upvotes}</div>

            {post.content && <p>{post.content}</p>}

            {post.image_url && <img src={post.image_url} alt='Post Visual' style={{ maxWidth: '400px' }} />}

            <button onClick={handleUpvote}>Upvote</button>

            <Link to={`/edit/${post.id}`}><button>Edit</button></Link>

            <button onClick={handleDelete}>Delete</button>

            {error && <span>{error}</span>}

            <hr/>

            <h3>Comments</h3>

            <ul>
                {comments.map((c, i) => (
                    <li key={i}>{c.content} <small>{new Date(c.created_at).toLocaleString()}</small></li>
                ))}
            </ul>

            <form onSubmit={handleComment}>
                <input
                    value={commentInput}
                    onChange={e => setCommentInput(e.target.value)}
                    placeholder='Leave a comment...'
                />

                <button type='submit'>Comment</button>
            </form>
        </div>
    );
}

export default PostPage;