import request from '@/config/axios'
import type { Dayjs } from 'dayjs';

/** 学生课程表 */
export interface Demo03Course {
    id: number; // 编号
    student_id?: number; // 学生编号
    name?: string; // 名字
    score?: number; // 分数
    creator?: string; // 创建者
    create_time?: Date; // 创建时间
    updater?: string; // 更新者
    update_time?: Date; // 更新时间
    deleted?: number; // 是否删除
    tenant_id?: number; // 租户编号
  }

// 学生课程表 API
export const Demo03CourseApi = {

  getDemo03CourseList: async (params: any) => {
    return await request.get({ url: `/yudao/demo03-course/simple-list`, params })
  },
  // 查询学生课程表文件分页
  getDemo03CoursePage: async (params: any) => {
    return await request.get({ url: `/yudao/demo03-course/page`, params })
  },

  // 查询学生课程表文件详情
  getDemo03Course: async (id: number) => {
    return await request.get({ url: `/yudao/demo03-course/get?id=` + id })
  },

  // 新增学生课程表文件
  createDemo03Course: async (data: Demo03Course) => {
    return await request.post({ url: `/yudao/demo03-course/create`, data })
  },

  // 修改学生课程表文件
  updateDemo03Course: async (data: Demo03Course) => {
    return await request.put({ url: `/yudao/demo03-course/update`, data })
  },

  // 删除学生课程表文件
  deleteDemo03Course: async (id: number) => {
    return await request.delete({ url: `/yudao/demo03-course/delete?id=` + id })
  },

  /** 批量删除学生课程表文件 */
  deleteDemo03CourseList: async (ids: number[]) => {
    return await request.delete({ url: `/yudao/demo03-course/delete-list?ids=${ids.join(',')}` })
  },

  // 导出学生课程表文件 Excel
  exportDemo03Course: async (params) => {
    return await request.download({ url: `/yudao/demo03-course/export-excel`, params })
  }
}