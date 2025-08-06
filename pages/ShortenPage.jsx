import React, { useState } from 'react';
import UrlForm from '../components/UrlForm';
import { Box, Typography, Card, CardContent } from '@mui/material';

function ShortenPage() {
  const [results, setResults] = useState([]);

  const handleAdd = (entry) => {
    setResults((prev) => [...prev, entry]);
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      <UrlForm onAdd={handleAdd} />
      <Box mt={4}>
        {results.map((entry, idx) => (
          <Card key={idx} sx={{ mb: 2 }}>
            <CardContent>
              <Typography>Original URL: {entry.longUrl}</Typography>
              <Typography>
                Short URL: http://localhost:3000/{entry.shortcode}
              </Typography>
              <Typography>Expires At: {entry.expiresAt}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default ShortenPage;

