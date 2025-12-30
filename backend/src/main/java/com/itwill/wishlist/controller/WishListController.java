package com.itwill.wishlist.controller;

import com.itwill.wishlist.dto.WishListDto;
import com.itwill.wishlist.service.WishListService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class WishListController {

    private final WishListService wishListService;

    /* 위시리스트 추가 */
    @PostMapping
    public void addWish(@RequestBody WishListDto dto) {
        wishListService.addWish(dto);
    }

    /* 위시리스트 조회 */
    @GetMapping
    public List<WishListDto> getWishList() {
        return wishListService.getWishList();
    }
}
