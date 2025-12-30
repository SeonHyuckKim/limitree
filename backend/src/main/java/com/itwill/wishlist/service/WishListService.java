package com.itwill.wishlist.service;

import com.itwill.wishlist.dto.WishListDto;

import java.util.List;

public interface WishListService {

    void addWish(WishListDto dto);

    List<WishListDto> getWishList();
}
