<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="应用名称" prop="appName">
            <el-input v-model="formData.appName" placeholder="请输入应用名称" />
          </el-form-item>
      <el-form-item label="前一个版本" prop="preVersion">
            <el-input v-model="formData.preVersion" placeholder="请输入前一个版本" />
          </el-form-item>
      <el-form-item label="版本号" prop="version">
            <el-input v-model="formData.version" placeholder="请输入版本号" />
          </el-form-item>
      <el-form-item label="版本类型(normal，date)" prop="versionType">
            <el-input v-model="formData.versionType" placeholder="请输入版本类型(normal，date)" />
          </el-form-item>
      <el-form-item label="版本号第一位" prop="version1">
            <el-input v-model="formData.version1" placeholder="请输入版本号第一位" />
          </el-form-item>
      <el-form-item label="版本号第二位" prop="version2">
            <el-input v-model="formData.version2" placeholder="请输入版本号第二位" />
          </el-form-item>
      <el-form-item label="版本号第三位" prop="version3">
            <el-input v-model="formData.version3" placeholder="请输入版本号第三位" />
          </el-form-item>
      <el-form-item label="版本号第四位" prop="version4">
            <el-input v-model="formData.version4" placeholder="请输入版本号第四位" />
          </el-form-item>
      <el-form-item label="任务状态" prop="status">
            <el-input v-model="formData.status" placeholder="请输入任务状态" />
          </el-form-item>
      <el-form-item label="结果数据" prop="result">
            <el-input v-model="formData.result" placeholder="请输入结果数据" />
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
import { PublishVersionApi, PublishVersion } from '@/api/infra/publishversion'


/** 示例联系人 表单 */
defineOptions({ name: 'PublishVersionForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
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
const formRules = reactive({
app_name: [{ required: true, message: '应用名称不能为空', trigger: 'blur' }],
status: [{ required: true, message: '任务状态不能为空', trigger: 'blur' }],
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
      const data = await PublishVersionApi.getPublishVersion(id)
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
    const data = formData.value as unknown as PublishVersion
    if (formType.value === 'create') {
      await PublishVersionApi.createPublishVersion(data)
      message.success(t('common.createSuccess'))
    } else {
      await PublishVersionApi.updatePublishVersion(data)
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
  }
  formRef.value?.resetFields()
}

</script>