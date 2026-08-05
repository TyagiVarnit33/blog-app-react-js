<<<<<<< HEAD
import React from 'react'
import {Editor} from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'

export default function RTE({name , control, label , defaultvalue = ""}) {
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

        <Controller
        name={name || "content"}
        control={control}
        render={({field: {onChange}}) => (
            <Editor
            apiKey='kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia'
            initialValue={defaultvalue}
            init={{
                initialValue: defaultvalue,
                height : 500,
                skin: "oxide-dark",
                content_css: "dark",
                menubar: true,
                plugins: [
                    'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
                    'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'tinymceai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'importword', 'exportword', 'exportpdf'
                ],
                toolbar: 'undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                tinycomments_mode: 'embedded',
                tinycomments_author: 'Author name',
                mergetags_list: [
                  { value: 'First.Name', title: 'First Name' },
                  { value: 'Email', title: 'Email' },
                ],
                tinymceai_token_provider: async () => {
                  try {
                    await fetch(`https://demo.api.tiny.cloud/1/kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia/auth/random`, { method: "POST", credentials: "include" });
                    return { token: await fetch(`https://demo.api.tiny.cloud/1/kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia/jwt/tinymceai`, { credentials: "include" }).then(r => r.text()) };
                  } catch (e) {
                      return {token: ""};
                  }
                },
                uploadcare_public_key: 'b3233e438b3f6152e2df',
                content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
            }}
            onEditorChange={onChange}
            />
        )}
        />
        
        </div>


    )
}
=======
import React from 'react'
import {Editor} from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'

export default function RTE({name , control, label , defaultvalue = ""}) {
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

        <Controller
        name={name || "content"}
        control={control}
        render={({field: {onChange}}) => (
            <Editor
            apiKey='kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia'
            initialValue={defaultvalue}
            init={{
                initialValue: defaultvalue,
                height : 500,
                skin: "oxide-dark",
                content_css: "dark",
                menubar: true,
                plugins: [
                    'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
                    'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'tinymceai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'importword', 'exportword', 'exportpdf'
                ],
                toolbar: 'undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                tinycomments_mode: 'embedded',
                tinycomments_author: 'Author name',
                mergetags_list: [
                  { value: 'First.Name', title: 'First Name' },
                  { value: 'Email', title: 'Email' },
                ],
                tinymceai_token_provider: async () => {
                  try {
                    await fetch(`https://demo.api.tiny.cloud/1/kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia/auth/random`, { method: "POST", credentials: "include" });
                    return { token: await fetch(`https://demo.api.tiny.cloud/1/kwbz9rflih9w9kcpnaqag5w0czv9hexmbnl3zwog6lyd19ia/jwt/tinymceai`, { credentials: "include" }).then(r => r.text()) };
                  } catch (e) {
                      return {token: ""};
                  }
                },
                uploadcare_public_key: 'b3233e438b3f6152e2df',
                content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
            }}
            onEditorChange={onChange}
            />
        )}
        />
        
        </div>


    )
}
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
