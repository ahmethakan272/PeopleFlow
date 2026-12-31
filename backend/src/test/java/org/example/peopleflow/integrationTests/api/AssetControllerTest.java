package org.example.peopleflow.integrationTests.api;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.peopleflow.controller.AssetController;
import org.example.peopleflow.dto.request.AssetCreateRequestDto;
import org.example.peopleflow.dto.request.AssetUpdateRequestDto;
import org.example.peopleflow.dto.response.AssetResponseDto;
import org.example.peopleflow.enums.AssetStatus;
import org.example.peopleflow.enums.AssetType;
import org.example.peopleflow.service.AssetService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;


import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AssetController.class)
@AutoConfigureMockMvc(addFilters = false)
@Import(org.example.peopleflow.exception.GlobalExceptionHandler.class)
class AssetControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private AssetService assetService;

    private AssetCreateRequestDto createDto() {
        AssetCreateRequestDto dto = new AssetCreateRequestDto();
        dto.setAssetName("Laptop");
        dto.setAssetType(AssetType.LAPTOP);
        dto.setSerialNumber("SN-123");
        dto.setBrand("Dell");
        dto.setModel("Latitude");
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Test asset");
        return dto;
    }

    private AssetUpdateRequestDto updateDto() {
        AssetUpdateRequestDto dto = new AssetUpdateRequestDto();
        dto.setAssetName("Updated Laptop");
        dto.setAssetType(AssetType.LAPTOP);
        dto.setSerialNumber("SN-123");
        dto.setBrand("Dell");
        dto.setModel("Latitude");
        dto.setStatus(AssetStatus.AVAILABLE);
        dto.setDescription("Updated asset");
        return dto;
    }

    private AssetResponseDto responseDto() {
        AssetResponseDto response = new AssetResponseDto();
        response.setId(1L);
        response.setAssetName("Laptop");
        response.setAssetType(AssetType.LAPTOP);
        response.setSerialNumber("SN-123");
        response.setStatus(AssetStatus.AVAILABLE);
        return response;
    }

    @Test
    void createAsset_shouldReturnCreated() throws Exception {
        AssetCreateRequestDto dto = createDto();
        AssetResponseDto response = responseDto();

        when(assetService.createAsset(any(AssetCreateRequestDto.class)))
                .thenReturn(response);

        mockMvc.perform(post("/api/assets")
                        .contentType("application/json")
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.assetName").value("Laptop"));
    }

    @Test
    void getAllAssets_shouldReturnOk() throws Exception {
        when(assetService.getAllAssets())
                .thenReturn(List.of(responseDto()));

        mockMvc.perform(get("/api/assets"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].assetName").value("Laptop"));
    }

    @Test
    void getAssetById_shouldReturnAsset() throws Exception {
        when(assetService.getAssetById(1L))
                .thenReturn(responseDto());

        mockMvc.perform(get("/api/assets/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.assetName").value("Laptop"));
    }

    @Test
    void getAssetBySerialNumber_shouldReturnAsset() throws Exception {
        when(assetService.getAssetBySerialNumber("SN-123"))
                .thenReturn(responseDto());

        mockMvc.perform(get("/api/assets/serial/SN-123"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.serialNumber").value("SN-123"));
    }

    @Test
    void searchByAssetName_shouldReturnAssets() throws Exception {
        when(assetService.searchByAssetName("Laptop"))
                .thenReturn(List.of(responseDto()));

        mockMvc.perform(get("/api/assets/search")
                        .param("assetName", "Laptop"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].assetName").value("Laptop"));
    }

    @Test
    void getAssetsByEmployeeId_shouldReturnAssets() throws Exception {
        when(assetService.getAssetsByEmployeeId(5L))
                .thenReturn(List.of(responseDto()));

        mockMvc.perform(get("/api/assets/employee/5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1));
    }

    @Test
    void getAssetsByAssignedById_shouldReturnAssets() throws Exception {
        when(assetService.getAssetsByAssignedById(7L))
                .thenReturn(List.of(responseDto()));

        mockMvc.perform(get("/api/assets/assigned-by/7"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].assetName").value("Laptop"));
    }

    @Test
    void updateAsset_shouldReturnUpdatedAsset() throws Exception {
        AssetUpdateRequestDto dto = updateDto();

        AssetResponseDto response = responseDto();
        response.setAssetName("Updated Laptop");

        when(assetService.updateAsset(eq(1L), any(AssetUpdateRequestDto.class)))
                .thenReturn(response);

        mockMvc.perform(put("/api/assets/1")
                        .contentType("application/json")
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.assetName").value("Updated Laptop"));
    }

    @Test
    void deleteAsset_shouldReturnNoContent() throws Exception {
        doNothing().when(assetService).deleteAsset(1L);

        mockMvc.perform(delete("/api/assets/1"))
                .andExpect(status().isNoContent());

        verify(assetService).deleteAsset(1L);
    }

    @Test
    void existsById_shouldReturnTrue() throws Exception {
        when(assetService.existsById(1L)).thenReturn(true);

        mockMvc.perform(get("/api/assets/1/exists"))
                .andExpect(status().isOk())
                .andExpect(content().string("true"));
    }

    @Test
    void countAssets_shouldReturnCount() throws Exception {
        when(assetService.countAssets()).thenReturn(5L);

        mockMvc.perform(get("/api/assets/count"))
                .andExpect(status().isOk())
                .andExpect(content().string("5"));
    }

    @Test
    void createAsset_shouldReturnBadRequest_whenAssetNameIsBlank()
            throws Exception {

        AssetCreateRequestDto dto = createDto();
        dto.setAssetName("");

        mockMvc.perform(post("/api/assets")
                        .contentType("application/json")
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isBadRequest());

        verify(assetService, never())
                .createAsset(any(AssetCreateRequestDto.class));
    }

    @Test
    void createAsset_shouldReturnBadRequest_whenAssetTypeIsNull()
            throws Exception {

        AssetCreateRequestDto dto = createDto();
        dto.setAssetType(null);

        mockMvc.perform(post("/api/assets")
                        .contentType("application/json")
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isBadRequest());

        verify(assetService, never())
                .createAsset(any(AssetCreateRequestDto.class));
    }
}
