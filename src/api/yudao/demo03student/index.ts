import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 学生表 */
export interface Demo03Student {
    id: number; // 编号
    name?: string; // 名字
    sex?: number; // 性别
    birthday?: Date; // 出生日期
    description?: string; // 简介
    creator?: string; // 创建者
    create_time?: Date; // 创建时间
    updater?: string; // 更新者
    update_time?: Date; // 更新时间
    deleted?: number; // 是否删除
    tenant_id?: number; // 租户编号
  }

// 学生表 API
export const Demo03StudentApi = {

  getDemo03StudentList: async (params: any) => {
    return await request.get({ url: `/yudao/demo03-student/simple-list`, params })
  },
  // 查询学生表文件分页
  getDemo03StudentPage: async (params: any) => {
    return await request.get({ url: `/yudao/demo03-student/page`, params })
  },

  // 查询学生表文件详情
  getDemo03Student: async (id: number) => {
    return await request.get({ url: `/yudao/demo03-student/get?id=` + id })
  },

  // 新增学生表文件
  createDemo03Student: async (data: Demo03Student) => {
    return await request.post({ url: `/yudao/demo03-student/create`, data })
  },

  // 修改学生表文件
  updateDemo03Student: async (data: Demo03Student) => {
    return await request.put({ url: `/yudao/demo03-student/update`, data })
  },

  // 删除学生表文件
  deleteDemo03Student: async (id: number) => {
    return await request.delete({ url: `/yudao/demo03-student/delete?id=` + id })
  },

  /** 批量删除学生表文件 */
  deleteDemo03StudentList: async (ids: number[]) => {
    return await request.delete({ url: `/yudao/demo03-student/delete-list?ids=${ids.join(',')}` })
  },

  // 导出学生表文件 Excel
  exportDemo03Student: async (params) => {
    return await request.download({ url: `/yudao/demo03-student/export-excel`, params })
  }
}