<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="维度名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入维度名称用于代码唯一标记使用" />
      </el-form-item>
      <el-form-item label="维度描述" prop="description">
        <el-input v-model="formData.description" placeholder="请输入维度描述" />
      </el-form-item>
      <el-form-item label="表类型" prop="tableModel">
        <el-input v-model="formData.tableModel" placeholder="请输入表类型" />
      </el-form-item>
      <el-form-item label="配置展示字段" prop="showField">
        <el-input v-model="formData.showField" placeholder="请输入配置展示字段" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { getIntDictOptions,getStrDictOptions, DICT_TYPE } from '@/utils/dict'
import { PackageCategoryApi, PackageCategory } from '@/api/system/packagecategory'


/** 示例联系人 表单 */
defineOptions({ name: 'PackageCategoryForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  name: undefined as string | undefined,
  tableModel: undefined as string | undefined,
  description: undefined as string | undefined,
  showField: undefined as string | undefined,
})
const formRules = reactive({
name: [{ required: true, message: '维度名称不能为空', trigger: 'blur' }],
tableModel: [{ required: true, message: '表类型不能为空', trigger: 'blur' }],
description: [{ required: true, message: '维度描述不能为空', trigger: 'blur' }],
showField: [{ required: true, message: '配置展示字段不能为空', trigger: 'blur' }],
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
      const data = await PackageCategoryApi.getPackageCategory(id)
      if (data) {
        formData.value = data
      } else {
        message.warning(t('common.getFailed'))
      }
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
    const data = formData.value as unknown as PackageCategory
    if (formType.value === 'create') {
      await PackageCategoryApi.createPackageCategory(data)
      message.success(t('common.createSuccess'))
    } else {
      await PackageCategoryApi.updatePackageCategory(data)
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
  name: undefined as string | undefined,
  tableModel: undefined as string | undefined,
  description: undefined as string | undefined,
  showField: undefined as string | undefined,
  }
  formRef.value?.resetFields()
}

</script>