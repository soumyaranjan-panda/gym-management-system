package com.gym.controller;

import com.gym.dto.MemberDTO;
import com.gym.entity.Member;
import com.gym.service.MemberService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "*")
public class MemberController {
    
    @Autowired
    private MemberService memberService;
    
    @PostMapping
    public ResponseEntity<Member> addMember(@Valid @RequestBody MemberDTO memberDTO) {
        Member member = memberService.addMember(memberDTO);
        return new ResponseEntity<>(member, HttpStatus.CREATED);
    }
    
    @GetMapping
    public ResponseEntity<List<Member>> getAllMembers() {
        List<Member> members = memberService.getAllMembers();
        return ResponseEntity.ok(members);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Member> getMemberById(@PathVariable Long id) {
        Member member = memberService.getMemberById(id);
        return ResponseEntity.ok(member);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Member> updateMember(@PathVariable Long id, @Valid @RequestBody MemberDTO memberDTO) {
        Member member = memberService.updateMember(id, memberDTO);
        return ResponseEntity.ok(member);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteMember(@PathVariable Long id) {
        memberService.deleteMember(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Member deleted successfully");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Member>> searchMembers(@RequestParam String query) {
        List<Member> members = memberService.searchMembers(query);
        return ResponseEntity.ok(members);
    }
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalMembers", memberService.getTotalMembers());
        stats.put("activeMembers", memberService.getActiveMembers());
        stats.put("expiredMembers", memberService.getExpiredMembers());
        stats.put("expiringSoonMembers", memberService.getExpiringSoonMembers());
        stats.put("totalRevenue", memberService.getTotalRevenue());
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/by-plan/{planId}")
    public ResponseEntity<List<Member>> getMembersByPlan(@PathVariable Long planId) {
        return ResponseEntity.ok(memberService.getMembersByPlan(planId));
    }
}