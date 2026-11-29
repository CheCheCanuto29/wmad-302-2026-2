
import { useEffect, useRef, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
  Button,
  Chip,
  Box,
  Select,
  MenuItem
} from '@mui/material';

import { Refresh } from '@mui/icons-material';
import { getRandomQuote, getTags } from '../services/quoteService';

export default function QuoteOfTheDay() {

  // TODO 1: Initialize states
  const [quote, setQuote] = useState({});
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState(null);

  // TODO 2: Create a reference
  const selectTagRef = useRef(null);

  // TODO 3: Load random quote
  const loadRandomQuote = async () => {
    const tag = selectTagRef.current?.value || '';

    const newQuote = await getRandomQuote(tag || null);

    setQuote(newQuote);
    setSelectedTag(tag || null);
  };

  // TODO 4: Load available tags
  const loadTags = async () => {
    const availableTags = await getTags();
    setTags(availableTags);
  };

  // TODO 5: Load data when component mounts
  useEffect(() => {
    loadRandomQuote();
    loadTags();
  }, []);

  return (
    <Card
      variant="elevation"
      elevation={5}
      sx={{
        maxWidth: 500,
        width: '100%',
        borderRadius: 3
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Stack spacing={3}>

          <Typography
            variant="overline"
            color="text.secondary"
            letterSpacing={2}
            textAlign="center"
          >
            Quote of the Day
          </Typography>

          <Box>
            {/* TODO 6: Display quote tags */}
            {(quote.tags || []).map((t) => (
              <Chip
                key={t}
                label={t}
                color={selectedTag === t ? 'success' : 'secondary'}
                sx={{ mr: 0.25 }}
              />
            ))}
          </Box>

          {/* TODO 7: Display quote text */}
          <Typography
            variant="h5"
            component="p"
            fontStyle="italic"
            textAlign="center"
            sx={{
              fontWeight: '400',
              lineHeight: 1.5
            }}
          >
            "{quote.text || 'Loading quote...'}"
          </Typography>

          {/* TODO 8: Display author */}
          <Typography
            variant="subtitle1"
            textAlign="right"
            color="text.secondary"
          >
            — {quote.author || 'Unknown author'}
          </Typography>

          <Divider />

          <Stack
            direction="row"
            spacing={0.5}
            justifyContent="space-between"
            alignItems="center"
          >

            {/* TODO 9: Attach reference */}
            <Select
              inputRef={selectTagRef}
              value={selectedTag || ''}
              onChange={(event) => {
                setSelectedTag(event.target.value || null);
              }}
              fullWidth
              displayEmpty
              size="small"
            >
              <MenuItem value="">
                <em>Any category</em>
              </MenuItem>

              {/* TODO 10: Generate category options */}
              {tags.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </Select>

            {/* TODO 11: Next Quote button */}
            <Button
              fullWidth
              variant="contained"
              startIcon={<Refresh />}
              sx={{
                borderRadius: 2,
                textTransform: 'none'
              }}
              onClick={loadRandomQuote}
            >
              Next Quote
            </Button>

          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
