package com.homemgr.controller;

import com.homemgr.common.Result;
import com.homemgr.entity.ServiceCategory;
import com.homemgr.service.ServiceCategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 服务分类控制器
 *
 * @author limingj
 */
@RestController
@RequestMapping("/api/v1/service-categories")
@RequiredArgsConstructor
@Tag(name = "服务分类")
public class ServiceCategoryController {

    private final ServiceCategoryService serviceCategoryService;

    @GetMapping
    @Operation(summary = "查询服务分类列表")
    public Result<List<ServiceCategory>> list() {
        return Result.ok(serviceCategoryService.list());
    }
}
