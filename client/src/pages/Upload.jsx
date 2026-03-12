import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Upload.css';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [topics, setTopics] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a video file');
      return;
    }

    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('topics', topics.trim());
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(' Video uploaded successfully! Redirecting...');
      setTimeout(() => navigate('/'), 5000);
    } catch (err) {
      console.error(err);
      setMessage(' Upload failed. Please try again.');
    }
  };

  const handleThumbnailChange = e => {
    const file = e.target.files[0];
    setThumbnail(file);
    setThumbnailPreview(file ? URL.createObjectURL(file) : null);
  };

  return (
    <div className="upload-page">
      <div className="upload-header">Upload Video</div>
      <div className="upload-body">
        <label>
          Title
          <input
          className="title-input"
            type="text"
            placeholder="Enter video title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            placeholder="Enter video description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </label>

        <label>
          Topics (comma separated)
          <input
            type="text"
            className="topics-input"
            placeholder="e.g. tech, tutorials"
            value={topics}
            onChange={e => setTopics(e.target.value)}
          />
        </label>

        <label>
          Video File
          <input
            type="file"
            accept="video/*"
            onChange={e => setFile(e.target.files[0])}
          />
        </label>

        <label>
          Thumbnail Image
          <input
            type="file"
            accept="image/*"
            onChange={handleThumbnailChange}
          />
        </label>

        {thumbnailPreview && (
          <div className="thumbnail-preview">
            <img src={thumbnailPreview} alt="Thumbnail preview" />
          </div>
        )}

        <button className="select-button" onClick={handleUpload}>
          Upload
        </button>
      </div>

      {message && <div className="upload-feedback">{message}</div>}
    </div>
  );
}
