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
      <el-form-item label="评价人的用户编号，关联 MemberUserDO 的 id 编号" prop="userId">
        <el-input
          v-model="queryParams.userId"
          placeholder="请输入评价人的用户编号，关联 MemberUserDO 的 id 编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="评价人名称" prop="userNickname">
        <el-input
          v-model="queryParams.userNickname"
          placeholder="请输入评价人名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="评价人头像" prop="userAvatar">
        <el-input
          v-model="queryParams.userAvatar"
          placeholder="请输入评价人头像"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="是否匿名" prop="anonymous">
        <el-select
          v-model="queryParams.anonymous"
          placeholder="请选择是否匿名"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="交易订单编号，关联 TradeOrderDO 的 id 编号" prop="orderId">
        <el-input
          v-model="queryParams.orderId"
          placeholder="请输入交易订单编号，关联 TradeOrderDO 的 id 编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="交易订单项编号，关联 TradeOrderItemDO 的 id 编号" prop="orderItemId">
        <el-input
          v-model="queryParams.orderItemId"
          placeholder="请输入交易订单项编号，关联 TradeOrderItemDO 的 id 编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="商品 SPU 编号，关联 ProductSpuDO 的 id" prop="spuId">
        <el-input
          v-model="queryParams.spuId"
          placeholder="请输入商品 SPU 编号，关联 ProductSpuDO 的 id"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="商品 SPU 名称" prop="spuName">
        <el-input
          v-model="queryParams.spuName"
          placeholder="请输入商品 SPU 名称"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="商品 SKU 编号，关联 ProductSkuDO 的 id 编号" prop="skuId">
        <el-input
          v-model="queryParams.skuId"
          placeholder="请输入商品 SKU 编号，关联 ProductSkuDO 的 id 编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="图片地址" prop="skuPicUrl">
        <el-input
          v-model="queryParams.skuPicUrl"
          placeholder="请输入图片地址"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]" prop="skuProperties">
        <el-input
          v-model="queryParams.skuProperties"
          placeholder="请输入属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="是否可见，true:显示false:隐藏" prop="visible">
        <el-select
          v-model="queryParams.visible"
          placeholder="请选择是否可见，true:显示false:隐藏"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="评分星级1-5分" prop="scores">
        <el-input
          v-model="queryParams.scores"
          placeholder="请输入评分星级1-5分"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="描述星级 1-5 星" prop="descriptionScores">
        <el-input
          v-model="queryParams.descriptionScores"
          placeholder="请输入描述星级 1-5 星"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="服务星级 1-5 星" prop="benefitScores">
        <el-input
          v-model="queryParams.benefitScores"
          placeholder="请输入服务星级 1-5 星"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="评论图片地址数组" prop="picUrls">
        <el-input
          v-model="queryParams.picUrls"
          placeholder="请输入评论图片地址数组"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="商家是否回复" prop="replyStatus">
        <el-select
          v-model="queryParams.replyStatus"
          placeholder="请选择商家是否回复"
          clearable
          class="!w-240px"
        >
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="回复管理员编号，关联 AdminUserDO 的 id 编号" prop="replyUserId">
        <el-input
          v-model="queryParams.replyUserId"
          placeholder="请输入回复管理员编号，关联 AdminUserDO 的 id 编号"
          clearable
          @keyup.enter="handleQuery"
          class="!w-240px"
        />
      </el-form-item>
      <el-form-item label="商家回复时间" prop="replyTime">
        <el-date-picker
          v-model="queryParams.replyTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker
          v-model="queryParams.createTime"
          value-format="YYYY-MM-DD HH:mm:ss"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :default-time="[new Date('1 00:00:00'), new Date('1 23:59:59')]"
          class="!w-220px"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="handleQuery"><Icon icon="ep:search" class="mr-5px" /> 搜索</el-button>
        <el-button @click="resetQuery"><Icon icon="ep:refresh" class="mr-5px" /> 重置</el-button>
        <el-button
          type="primary"
          plain
          @click="openForm('create')"
          v-hasPermi="['product:jiguo:create']"
        >
          <Icon icon="ep:plus" class="mr-5px" /> 新增
        </el-button>
        <el-button
          type="success"
          plain
          @click="handleExport"
          :loading="exportLoading"
          v-hasPermi="['product:jiguo:export']"
        >
          <Icon icon="ep:download" class="mr-5px" /> 导出
        </el-button>
        <el-button
            type="danger"
            plain
            :disabled="isEmpty(checkedIds)"
            @click="handleDeleteBatch"
            v-hasPermi="['product:jiguo:delete']"
        >
          <Icon icon="ep:delete" class="mr-5px" /> 批量删除
        </el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <!-- 列表 -->
  <ContentWrap>
    <el-table
        row-key="id"
        v-loading="loading"
        :data="list"
        :stripe="true"
        :show-overflow-tooltip="true"
        @selection-change="handleRowCheckboxChange"
    >
    <el-table-column type="selection" width="55" />
      <el-table-column label="主键自增" align="center" prop="id" />
      <el-table-column label="评价人的用户编号，关联 MemberUserDO 的 id 编号" align="center" prop="userId" />
      <el-table-column label="评价人名称" align="center" prop="userNickname" />
      <el-table-column label="评价人头像" align="center" prop="userAvatar" />
      <el-table-column label="是否匿名" align="center" prop="anonymous" />
      <el-table-column label="交易订单编号，关联 TradeOrderDO 的 id 编号" align="center" prop="orderId" />
      <el-table-column label="交易订单项编号，关联 TradeOrderItemDO 的 id 编号" align="center" prop="orderItemId" />
      <el-table-column label="商品 SPU 编号，关联 ProductSpuDO 的 id" align="center" prop="spuId" />
      <el-table-column label="商品 SPU 名称" align="center" prop="spuName" />
      <el-table-column label="商品 SKU 编号，关联 ProductSkuDO 的 id 编号" align="center" prop="skuId" />
      <el-table-column label="图片地址" align="center" prop="skuPicUrl" />
      <el-table-column label="属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]" align="center" prop="skuProperties" />
      <el-table-column label="是否可见，true:显示false:隐藏" align="center" prop="visible" />
      <el-table-column label="评分星级1-5分" align="center" prop="scores" />
      <el-table-column label="描述星级 1-5 星" align="center" prop="descriptionScores" />
      <el-table-column label="服务星级 1-5 星" align="center" prop="benefitScores" />
      <el-table-column label="评论内容" align="center" prop="content" />
      <el-table-column label="评论图片地址数组" align="center" prop="picUrls" />
      <el-table-column label="商家是否回复" align="center" prop="replyStatus" />
      <el-table-column label="回复管理员编号，关联 AdminUserDO 的 id 编号" align="center" prop="replyUserId" />
      <el-table-column label="商家回复内容" align="center" prop="replyContent" />
      <el-table-column
        label="商家回复时间"
        align="center"
        prop="replyTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        :formatter="dateFormatter"
        width="180px"
      />
      <el-table-column label="操作" align="center" min-width="120px">
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="openForm('update', scope.row.id)"
            v-hasPermi="['product:jiguo:update']"
          >
            编辑
          </el-button>
          <el-button
            link
            type="danger"
            @click="handleDelete(scope.row.id)"
            v-hasPermi="['product:jiguo:delete']"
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
  <JiguoForm ref="formRef" @success="getList" />
</template>

<script setup lang="ts">
import { isEmpty } from '@/utils/is'
import { dateFormatter } from '@/utils/formatTime'
import download from '@/utils/download'
import { JiguoApi, Jiguo } from '@/api/product/product'
import JiguoForm from './JiguoForm.vue'

/** 刘吉国测试 列表 */
defineOptions({ name: 'Jiguo' })

const message = useMessage() // 消息弹窗
const { t } = useI18n() // 国际化

const loading = ref(true) // 列表的加载中
const list = ref<Jiguo[]>([]) // 列表的数据
const total = ref(0) // 列表的总页数
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  userId: undefined,
  userNickname: undefined,
  userAvatar: undefined,
  anonymous: undefined,
  orderId: undefined,
  orderItemId: undefined,
  spuId: undefined,
  spuName: undefined,
  skuId: undefined,
  skuPicUrl: undefined,
  skuProperties: undefined,
  visible: undefined,
  scores: undefined,
  descriptionScores: undefined,
  benefitScores: undefined,
  content: undefined,
  picUrls: undefined,
  replyStatus: undefined,
  replyUserId: undefined,
  replyContent: undefined,
  replyTime: [],
  createTime: []
})
const queryFormRef = ref() // 搜索的表单
const exportLoading = ref(false) // 导出的加载中

/** 查询列表 */
const getList = async () => {
  loading.value = true
  try {
    const data = await JiguoApi.getJiguoPage(queryParams)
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
    await JiguoApi.deleteJiguo(id)
    message.success(t('common.delSuccess'))
    // 刷新列表
    await getList()
  } catch {}
}

/** 批量删除刘吉国测试 */
const handleDeleteBatch = async () => {
  try {
    // 删除的二次确认
    await message.delConfirm()
    await JiguoApi.deleteJiguoList(checkedIds.value);
    message.success(t('common.delSuccess'))
    await getList();
  } catch {}
}

const checkedIds = ref<number[]>([])
const handleRowCheckboxChange = (records: Jiguo[]) => {
  checkedIds.value = records.map((item) => item.id);
}

/** 导出按钮操作 */
const handleExport = async () => {
  try {
    // 导出的二次确认
    await message.exportConfirm()
    // 发起导出
    exportLoading.value = true
    const data = await JiguoApi.exportJiguo(queryParams)
    download.excel(data, '刘吉国测试.xls')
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