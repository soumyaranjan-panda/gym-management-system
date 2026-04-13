package com.gym.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "membership_plans")
public class MembershipPlan {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(name = "duration_months", nullable = false)
    private Integer durationMonths;
    
    @Column(nullable = false)
    private BigDecimal price;
    
    @Column(length = 1000)
    private String description;
    
    @Column(length = 500)
    private String features;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
    
    @Column(name = "is_free_transfer")
    private Boolean isFreeTransfer = false;
    
    @Column(name = "transfer_fee")
    private BigDecimal transferFee = new BigDecimal("500");

    public MembershipPlan() {}

    public MembershipPlan(String name, Integer durationMonths, BigDecimal price, String description, String features) {
        this.name = name;
        this.durationMonths = durationMonths;
        this.price = price;
        this.description = description;
        this.features = features;
        this.isActive = true;
        this.isFreeTransfer = false;
        this.transferFee = new BigDecimal("500");
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public Integer getDurationMonths() { return durationMonths; }
    public void setDurationMonths(Integer durationMonths) { this.durationMonths = durationMonths; }
    
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getFeatures() { return features; }
    public void setFeatures(String features) { this.features = features; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public Boolean getIsFreeTransfer() { return isFreeTransfer; }
    public void setIsFreeTransfer(Boolean isFreeTransfer) { this.isFreeTransfer = isFreeTransfer; }
    
    public BigDecimal getTransferFee() { return transferFee; }
    public void setTransferFee(BigDecimal transferFee) { this.transferFee = transferFee; }
}