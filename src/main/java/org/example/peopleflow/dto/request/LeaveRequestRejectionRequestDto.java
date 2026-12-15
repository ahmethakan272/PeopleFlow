package org.example.peopleflow.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// Onay İçin Gerek Yok Çünkü Bir şey göndermiyoruz burda ise sebep gönderiyoruz
public class LeaveRequestRejectionRequestDto {

    @NotBlank(message = "Rejection reason is required")
    @Size(max = 500, message = "Rejection reason cannot exceed 500 characters")
    private String rejectionReason;

    public LeaveRequestRejectionRequestDto() {
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }
}
