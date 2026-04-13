package com.gym.controller;

import com.gym.entity.Transfer;
import com.gym.service.TransferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transfers")
@CrossOrigin(origins = "*")
public class TransferController {
    
    @Autowired
    private TransferService transferService;
    
    @PostMapping
    public ResponseEntity<Transfer> transferMembership(@RequestBody Map<String, Object> request) {
        Long fromMemberId = Long.valueOf(request.get("fromMemberId").toString());
        Long toMemberId = Long.valueOf(request.get("toMemberId").toString());
        String notes = request.get("notes") != null ? request.get("notes").toString() : null;
        
        Transfer transfer = transferService.transferMembership(fromMemberId, toMemberId, notes);
        return new ResponseEntity<>(transfer, HttpStatus.CREATED);
    }
    
    @GetMapping
    public ResponseEntity<List<Transfer>> getAllTransfers() {
        return ResponseEntity.ok(transferService.getAllTransfers());
    }
    
    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Transfer>> getTransfersByMember(@PathVariable Long memberId) {
        return ResponseEntity.ok(transferService.getTransfersByMember(memberId));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Transfer> getTransferById(@PathVariable Long id) {
        return ResponseEntity.ok(transferService.getTransferById(id));
    }
}