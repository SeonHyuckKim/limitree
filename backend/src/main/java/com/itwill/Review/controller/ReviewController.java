package com.itwill.review.controller;

import com.itwill.review.ReviewService;
import com.itwill.review.dto.ReviewDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/products/{productId}/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public List<ReviewDto> reviews(@PathVariable Long productId) {
        return reviewService.getReviewsByProduct(productId);
    }
}
