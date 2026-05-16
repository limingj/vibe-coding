package com.homemgr.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.homemgr.entity.ServiceCategory;
import com.homemgr.mapper.ServiceCategoryMapper;
import com.homemgr.service.ServiceCategoryService;
import org.springframework.stereotype.Service;

/**
 * 服务分类 Service 实现
 *
 * @author limingj
 */
@Service
public class ServiceCategoryServiceImpl
        extends ServiceImpl<ServiceCategoryMapper, ServiceCategory>
        implements ServiceCategoryService {
}
