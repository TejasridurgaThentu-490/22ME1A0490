import React, { useState } from 'react';
import { TextField, Button, Box, Grid } from '@mui/material';
import Logger from '../middleware/logger';
import { addUrl } from '../services/UrlService';

function generateShortcode() {
  return Math.random().toString(36).substring(2, 8);
}

function UrlForm({ onAdd }) {
  const [entries, setEntries] = useState([
    { longUrl: '', validity: '', shortcode: '' },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const handleAddField = () => {
    if (entries.length < 5) {
      setEntries([...entries, { longUrl: '', validity: '', shortcode: '' }]);
    }
  };

  const handleSubmit = () => {
    entries.forEach((entry) => {
      try {
        const url = new URL(entry.longUrl);
        const valid = parseInt(entry.validity) || 30;
        const sc = entry.shortcode || generateShortcode();

        const now = new Date();
        const expiry = new Date(now.getTime() + valid * 60000);

        const newEntry = {
          longUrl: url.href,
          shortcode: sc,
          createdAt: now.toISOString(),
          expiresAt: expiry.toISOString(),
          clicks: [],
        };

        Logger.log('Short URL created', newEntry);
        addUrl(newEntry);
        onAdd(newEntry);
      } catch (e) {
        alert(`Invalid entry: ${entry.longUrl}`);
      }
    });
  };

  return (
    <Box>
      {entries.map((entry, idx) => (
        <Grid container spacing={2} key={idx} sx={{ mb: 2 }}>
          <Grid item xs={5}>
            <TextField
              fullWidth
              label="Long URL"
              value={entry.longUrl}
              onChange={(e) => handleChange(idx, 'longUrl', e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Validity (mins)"
              type="number"
              value={entry.validity}
              onChange={(e) => handleChange(idx, 'validity', e.target.value)}
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              fullWidth
              label="Custom Shortcode (optional)"
              value={entry.shortcode}
              onChange={(e) => handleChange(idx, 'shortcode', e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button onClick={handleAddField} disabled={entries.length >= 5}>
        Add More
      </Button>
      <Button variant="contained" onClick={handleSubmit} sx={{ ml: 2 }}>
        Shorten URLs
      </Button>
    </Box>
  );
}

export default UrlForm;
