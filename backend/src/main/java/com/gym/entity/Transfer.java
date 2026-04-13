package com.gym.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "transfers")
public class Transfer {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "from_member_id", nullable = false)
    private Long fromMemberId;
    
    @Column(name = "to_member_id", nullable = false)
    private Long toMemberId;
    
    @Column(name = "plan_id", nullable = false)
    private Long planId;
    
    @Column(name = "original_end_date", nullable = false)
    private LocalDate originalEndDate;
    
    @Column(name = "remaining_days")
    private Integer remainingDays;
    
    @Column(name = "transfer_fee", nullable = false)
    private BigDecimal transferFee;
    
    @Column(name = "is_free_transfer")
    private Boolean isFreeTransfer = false;
    
    @Column(name = "transfer_date", nullable = false)
    private LocalDate transferDate;
    
    @Column(name = "new_end_date", nullable = false)
    private LocalDate newEndDate;
    
    @Column(name = "status", nullable = false)
    private String status = "COMPLETED";
    
    @Column(name = "notes")
    private String notes;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Transfer() {}
    
    public Transfer(Long fromMemberId, Long toMemberId, Long planId, LocalDate originalEndDate, 
                    Integer remainingDays, BigDecimal transferFee, Boolean isFreeTransfer,
                    LocalDate transferDate, LocalDate newEndDate) {
        this.fromMemberId = fromMemberId;
        this.toMemberId = toMemberId;
        this.planId = planId;
        this.originalEndDate = originalEndDate;
        this.remainingDays = remainingDays;
        this.transferFee = transferFee;
        this.isFreeTransfer = isFreeTransfer;
        this.transferDate = transferDate;
        this.newEndDate = newEndDate;
        this.status = "COMPLETED";
        this.createdAt = LocalDateTime.now();
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getFromMemberId() { return fromMemberId; }
    public void setFromMemberId(Long fromMemberId) { this.fromMemberId = fromMemberId; }
    
    public Long getToMemberId() { return toMemberId; }
    public void setToMemberId(Long toMemberId) { this.toMemberId = toMemberId; }
    
    public Long getPlanId() { return planId; }
    public void setPlanId(Long planId) { this.planId = planId; }
    
    public LocalDate getOriginalEndDate() { return originalEndDate; }
    public void setOriginalEndDate(LocalDate originalEndDate) { this.originalEndDate = originalEndDate; }
    
    public Integer getRemainingDays() { return remainingDays; }
    public void setRemainingDays(Integer remainingDays) { this.remainingDays = remainingDays; }
    
    public BigDecimal getTransferFee() { return transferFee; }
    public void setTransferFee(BigDecimal transferFee) { this.transferFee = transferFee; }
    
    public Boolean getIsFreeTransfer() { return isFreeTransfer; }
    public void setIsFreeTransfer(Boolean isFreeTransfer) { this.isFreeTransfer = isFreeTransfer; }
    
    public LocalDate getTransferDate() { return transferDate; }
    public void setTransferDate(LocalDate transferDate) { this.transferDate = transferDate; }
    
    public LocalDate getNewEndDate() { return newEndDate; }
    public void setNewEndDate(LocalDate newEndDate) { this.newEndDate = newEndDate; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}