<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="评价人的用户编号，关联 MemberUserDO 的 id 编号" prop="userId">
        <el-input v-model="formData.userId" placeholder="请输入评价人的用户编号，关联 MemberUserDO 的 id 编号" />
      </el-form-item>
      <el-form-item label="评价人名称" prop="userNickname">
        <el-input v-model="formData.userNickname" placeholder="请输入评价人名称" />
      </el-form-item>
      <el-form-item label="评价人头像" prop="userAvatar">
        <el-input v-model="formData.userAvatar" placeholder="请输入评价人头像" />
      </el-form-item>
      <el-form-item label="是否匿名" prop="anonymous">
        <el-radio-group v-model="formData.anonymous">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="交易订单编号，关联 TradeOrderDO 的 id 编号" prop="orderId">
        <el-input v-model="formData.orderId" placeholder="请输入交易订单编号，关联 TradeOrderDO 的 id 编号" />
      </el-form-item>
      <el-form-item label="交易订单项编号，关联 TradeOrderItemDO 的 id 编号" prop="orderItemId">
        <el-input v-model="formData.orderItemId" placeholder="请输入交易订单项编号，关联 TradeOrderItemDO 的 id 编号" />
      </el-form-item>
      <el-form-item label="商品 SPU 编号，关联 ProductSpuDO 的 id" prop="spuId">
        <el-input v-model="formData.spuId" placeholder="请输入商品 SPU 编号，关联 ProductSpuDO 的 id" />
      </el-form-item>
      <el-form-item label="商品 SPU 名称" prop="spuName">
        <el-input v-model="formData.spuName" placeholder="请输入商品 SPU 名称" />
      </el-form-item>
      <el-form-item label="商品 SKU 编号，关联 ProductSkuDO 的 id 编号" prop="skuId">
        <el-input v-model="formData.skuId" placeholder="请输入商品 SKU 编号，关联 ProductSkuDO 的 id 编号" />
      </el-form-item>
      <el-form-item label="图片地址" prop="skuPicUrl">
        <el-input v-model="formData.skuPicUrl" placeholder="请输入图片地址" />
      </el-form-item>
      <el-form-item label="属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]" prop="skuProperties">
        <el-input v-model="formData.skuProperties" placeholder="请输入属性数组，JSON 格式 [{propertId: , valueId: }, {propertId: , valueId: }]" />
      </el-form-item>
      <el-form-item label="是否可见，true:显示false:隐藏" prop="visible">
        <el-radio-group v-model="formData.visible">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="评分星级1-5分" prop="scores">
        <el-input v-model="formData.scores" placeholder="请输入评分星级1-5分" />
      </el-form-item>
      <el-form-item label="描述星级 1-5 星" prop="descriptionScores">
        <el-input v-model="formData.descriptionScores" placeholder="请输入描述星级 1-5 星" />
      </el-form-item>
      <el-form-item label="服务星级 1-5 星" prop="benefitScores">
        <el-input v-model="formData.benefitScores" placeholder="请输入服务星级 1-5 星" />
      </el-form-item>
      <el-form-item label="评论内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="评论图片地址数组" prop="picUrls">
        <el-input v-model="formData.picUrls" placeholder="请输入评论图片地址数组" />
      </el-form-item>
      <el-form-item label="商家是否回复" prop="replyStatus">
        <el-radio-group v-model="formData.replyStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="回复管理员编号，关联 AdminUserDO 的 id 编号" prop="replyUserId">
        <el-input v-model="formData.replyUserId" placeholder="请输入回复管理员编号，关联 AdminUserDO 的 id 编号" />
      </el-form-item>
      <el-form-item label="商家回复内容" prop="replyContent">
        <Editor v-model="formData.replyContent" height="150px" />
      </el-form-item>
      <el-form-item label="商家回复时间" prop="replyTime">
        <el-date-picker
          v-model="formData.replyTime"
          type="date"
          value-format="x"
          placeholder="选择商家回复时间"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { JiguoApi, Jiguo } from '@/api/product/product'

/** 刘吉国测试 表单 */
defineOptions({ name: 'JiguoForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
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
  replyTime: undefined
})
const formRules = reactive({
  userId: [{ required: true, message: '评价人的用户编号，关联 MemberUserDO 的 id 编号不能为空', trigger: 'blur' }],
  anonymous: [{ required: true, message: '是否匿名不能为空', trigger: 'blur' }],
  spuId: [{ required: true, message: '商品 SPU 编号，关联 ProductSpuDO 的 id不能为空', trigger: 'blur' }],
  skuId: [{ required: true, message: '商品 SKU 编号，关联 ProductSkuDO 的 id 编号不能为空', trigger: 'blur' }],
  skuPicUrl: [{ required: true, message: '图片地址不能为空', trigger: 'blur' }],
  scores: [{ required: true, message: '评分星级1-5分不能为空', trigger: 'blur' }],
  descriptionScores: [{ required: true, message: '描述星级 1-5 星不能为空', trigger: 'blur' }],
  benefitScores: [{ required: true, message: '服务星级 1-5 星不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '评论内容不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await JiguoApi.getJiguo(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as Jiguo
    if (formType.value === 'create') {
      await JiguoApi.createJiguo(data)
      message.success(t('common.createSuccess'))
    } else {
      await JiguoApi.updateJiguo(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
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
    replyTime: undefined
  }
  formRef.value?.resetFields()
}
</script>