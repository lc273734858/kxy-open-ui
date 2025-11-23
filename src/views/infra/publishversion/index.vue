<template>
  <ContentWrap>
    <!-- 搜索工作栏 -->
    <el-form
      class="-mb-15px"
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item label="应用名称" prop="appName">
            <el-input
              v-model="queryParams.appName"
              placeholder="请输入应用名称"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="前一个版本" prop="preVersion">
            <el-input
              v-model="queryParams.preVersion"
              placeholder="请输入前一个版本"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本号" prop="version">
            <el-input
              v-model="queryParams.version"
              placeholder="请输入版本号"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本类型(normal，date)" prop="versionType">
            <el-input
              v-model="queryParams.versionType"
              placeholder="请输入版本类型(normal，date)"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本号第一位" prop="version1">
            <el-input
              v-model="queryParams.version1"
              placeholder="请输入版本号第一位"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本号第二位" prop="version2">
            <el-input
              v-model="queryParams.version2"
              placeholder="请输入版本号第二位"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本号第三位" prop="version3">
            <el-input
              v-model="queryParams.version3"
              placeholder="请输入版本号第三位"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="版本号第四位" prop="version4">
            <el-input
              v-model="queryParams.version4"
              placeholder="请输入版本号第四位"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="任务状态" prop="status">
            <el-input
              v-model="queryParams.status"
              placeholder="请输入任务状态"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item label="结果数据" prop="result">
            <el-input
              v-model="queryParams.result"
              placeholder="请输入结果数据"
              clearable
              @keyup.enter="handleQuery"
              class="!w-240px"
            />
          </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['infra:publish-version:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['infra:publish-version:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
        <el-button
            type="danger"
            plain
            :disabled="isEmpty(checkedIds)"
            @click="handleDeleteBatch"
            v-hasPermi="['infra:publish-version:delete']"
        >
          <Icon icon="ep:delete" class="mr-5px" /> 批量删除
        </el-button>

      </el-form-item>
    </el-form>
  </ContentWrap>
  <ContentWrap>
  <!-- 列表 -->

    <el-table
        row-key="id"
        v-loading="loading"
        :data="list"
        :stripe="true"
        :show-overflow-tooltip="true"
        @selection-change="handleRowCheckboxChange"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column label="应用名称" align="left" prop="appName" />
      <el-table-column label="前一个版本" align="left" prop="preVersion" />
      <el-table-column label="版本号" align="left" prop="version" />
      <el-table-column label="版本类型(normal，date)" align="left" prop="versionType" />
      <el-table-column label="版本号第一位" align="left" prop="version1" />
      <el-table-column label="版本号第二位" align="left" prop="version2" />
      <el-table-column label="版本号第三位" align="left" prop="version3" />
      <el-table-column label="版本号第四位" align="left" prop="version4" />
      <el-table-column label="任务状态" align="left" prop="status" />
      <el-table-column label="结果数据" align="left" prop="result" />
      <el-table-column label="操作" align="center" min-width="120px" fixed="right">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['infra:publish-version:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['infra:publish-version:delete']"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>

  <!-- 表单弹窗：添加/修改 -->
  <PublishVersionForm ref="formRef" @success="getList" />
  
</template>

<script setup lang="ts">
import { getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { isEmpty } from '@/utils/is'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { PublishVersionApi, PublishVersion } from '@/api/infra/publishversion'
import PublishVersionForm from './PublishVersionForm.vue'
/** 发布版本管理 列表 */
defineOptions({ name: 'PublishVersion' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<PublishVersion[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  appName: undefined as string | undefined,
  preVersion: undefined as string | undefined,
  version: undefined as string | undefined,
  versionType: undefined as string | undefined,
  version1: undefined as number | undefined,
  version2: undefined as number | undefined,
  version3: undefined as number | undefined,
  version4: undefined as number | undefined,
  status: undefined as number | undefined,
  result: undefined as string | undefined,
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {

    const data = await PublishVersionApi.getPublishVersionPage(queryParams)
    list.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value.resetFields()
  handleQuery()
}

/** 添加/修改操作 */
const formRef = ref()
const openForm = (type: string, id?: number) => {
  formRef.value.open(type, id)
}

/** 删除按钮操作 */
const handleDelete = async (id: number) => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    // 发起删除
    await PublishVersionApi.deletePublishVersion(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 批量删除发布版本管理 */
const handleDeleteBatch = async () => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    await PublishVersionApi.deletePublishVersionList(checkedIds.value);
    message.success(t('common.delSuccess'))
    await getList();
  } catch {}
}

const checkedIds = ref<number[]>([])
const handleRowCheckboxChange = (records: PublishVersion[]) => {
  checkedIds.value = records.map((item) => item.id);
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await PublishVersionApi.exportPublishVersion(queryParams)
    download.excel(data, '{table_des}.xls')
  } catch {
  } finally {
    exportLoading.value = false
  }
}




/** 初始化 **/
onMounted(() => {
  getList()
})
</script>