package com.rn_talk.rn;
import android.content.Context;
import android.widget.Toast;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.rn_talk.BuildConfig;

import java.util.Objects;

public class AppModule extends ReactContextBaseJavaModule{

    public AppModule(){
        super();
    }

    public AppModule(ReactApplicationContext context){
        super(context);
    }

    @NonNull
    @Override
    public String getName() {
        return "App";
    }

    // 这是个桥接方法,提供给React侧调用
    @ReactMethod
    public void openGallery(){
        Context context = Objects.requireNonNull(getCurrentActivity()).getApplicationContext();
        Toast.makeText(context,"这是原始方法",Toast.LENGTH_SHORT).show();
    }
    // 这是个桥接方法,提供给React侧调用
    @ReactMethod
    public void getVersionName(Promise promise){
        String versionName = BuildConfig.VERSION_NAME;
        if(versionName == null){
            promise.reject(new Throwable("获取失败"));
        }else {
            promise.resolve(versionName);
        }
    }
}
