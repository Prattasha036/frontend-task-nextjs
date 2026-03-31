"use client";

import React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Skeleton,
  Box,
} from "@mui/material";

export default function NewsCard({ item }) {
  
  if (!item) {
    return (
      <Card sx={{ borderRadius: 3, boxShadow: 3, height: "100%" }}>
        <Skeleton variant="rectangular" height={220} />
        <CardContent>
          <Skeleton height={30} width="80%" />
          <Skeleton height={20} />
          <Skeleton height={20} />
          <Skeleton height={40} sx={{ mt: 2 }} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
        },
      }}
    >
      {/* Image */}
      <Box sx={{ overflow: "hidden" }}>
        <Link href={`/news/${item._id}`}>
          <CardMedia
            component="img"
            image={item.imageUrl}
            alt="news image"
            sx={{
              height: 220,
              objectFit: "cover",
              transition: "0.3s",
              "&:hover": {
                transform: "scale(1.05)",
              },
              cursor: "pointer",
            }}
          />
        </Link>
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          fontWeight="bold"
          gutterBottom
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {item.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.description}
        </Typography>
      </CardContent>

      {/* Button */}
      <Box sx={{ p: 2, pt: 0 }}>
        <Link href={`/news/${item._id}`}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#2563eb", // blue-600
              "&:hover": {
                backgroundColor: "#1d4ed8",
              },
              textTransform: "none",
              fontWeight: "bold",
            }}
          >
            Read More
          </Button>
        </Link>
      </Box>
    </Card>
  );
}