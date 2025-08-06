import { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import { useParams, useNavigate } from 'react-router-dom';

const EditPost = () => {
    const { id } = useParams();

    const [title, setTitle] = useState('');

    const [content, setContent] = useState('');

    const [imageUrl, setImageUrl] = useState('');

    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            const { data } = await supabase.from('posts').select('*').eq('id', id).single();

            setTitle(data.title);

            setContent(data.content || '');

            setImageUrl(data.image_url || '');
        };

        fetchPost();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Title is required.');

            return;
        }

        const { error } = await supabase
            .from('posts')
            .update({ title, content, image_url: imageUrl })
            .eq('id', id);

        if (error) setError(error.message);
        else navigate(`/post/${id}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <span>{error}</span>}

            <input
                type='text'
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
            />

            <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
            />

            <input
                type='text'
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
            />

            <button type='submit'>Save Changes</button>

            <button type='button' onClick={() => navigate(`/post/${id}`)}>Cancel</button>
        </form>
    );
}

export default EditPost;