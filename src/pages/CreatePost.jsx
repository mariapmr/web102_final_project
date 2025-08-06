import { useState } from 'react';
import { supabase } from '../supabase';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
    const [title, setTitle] = useState('');

    const [content, setContent] = useState('');

    const [imageUrl, setImageUrl] = useState('');

    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Title is required.');

            return;
        }

        const { data, error } = await supabase
            .from('posts')
            .insert([{ title, content, image_url: imageUrl }
        ]);

        if (error) setError(error.message);

        else navigate('/');
    }

    return (
        <form onSubmit={handleSubmit}>
            {error && <span>{error}</span>}

            <input
                type='text'
                placeholder='Title (required)'
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
            />

            <textarea
                placeholder='Content'
                value={content}
                onChange={e => setContent(e.target.value)}
            />

            <input
                type='text'
                placeholder='Image URL'
                value={imageUrl}
                onChange={e => setImageUrl(e.target.value)}
            />

            <button type='submit'>Create Post</button>
        </form>
    );
}

export default CreatePost;