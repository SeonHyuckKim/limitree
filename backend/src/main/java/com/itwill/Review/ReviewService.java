package com.itwill.review;

import com.itwill.review.dto.ReviewDto;

import java.util.List;

public interface ReviewService {

    List<ReviewDto> getReviewsByProduct(Long productId);
}
