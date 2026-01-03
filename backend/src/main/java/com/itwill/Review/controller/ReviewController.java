package com.itwill.review.controller;

import com.itwill.review.ReviewService;
import com.itwill.review.dto.ReviewDto;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/product/{productId}/reviews")
@CrossOrigin(origins = {"http://localhost:3000",
                        "http://172.21.48.1:3000"
},allowCredentials = "true")
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public List<ReviewDto> reviews(@PathVariable Long productId) {
        return reviewService.getReviewsByProduct(productId);
    }
}
