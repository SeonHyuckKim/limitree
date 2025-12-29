package com.itwill.product.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "product_variation_size")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProductVariationSize {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "product_variation_size_seq")
    @SequenceGenerator(name = "product_variation_size_seq", sequenceName = "PRODUCT_VARIATION_SIZE_SEQ", allocationSize = 1)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "p_variation_id")
    private ProductVariation productVariation;

    private String name; // "x" , "m" , "xl", "xxl"
    private Integer stock;

}
