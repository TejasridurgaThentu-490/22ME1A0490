import React from 'react';
import { getAllUrls } from '../services/UrlService';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function StatsPage() {
  const urls = getAllUrls();

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      {urls.map((entry, idx) => (
        <Card key={idx} sx={{ mb: 2 }}>
          <CardContent>
            <Typography>Shortcode: {entry.shortcode}</Typography>
            <Typography>Original URL: {entry.longUrl}</Typography>
            <Typography>Created At: {entry.createdAt}</Typography>
            <Typography>Expires At: {entry.expiresAt}</Typography>
            <Typography>Total Clicks: {entry.clicks?.length || 0}</Typography>

            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Click Details</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {(entry.clicks || []).map((click, i) => (
                  <Typography key={i}>
                    {click.timestamp} - Referrer: {click.referrer} - Location:{' '}
                    {click.location || 'N/A'}
                  </Typography>
                ))}
              </AccordionDetails>
            </Accordion>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default StatsPage;
