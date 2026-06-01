package com.rn_talk.viewmanager;

import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.common.MapBuilder;
import com.facebook.react.common.mapbuffer.MapBuffer;
import com.facebook.react.uimanager.SimpleViewManager;
import com.facebook.react.uimanager.ThemedReactContext;
import com.facebook.react.uimanager.annotations.ReactProp;
import com.rn_talk.view.InfoView;

import java.util.Map;

public class InfoViewManager extends SimpleViewManager<InfoView> {

    @NonNull
    @Override
    public String getName() {
        return "NativeInfoView";
    }

    @NonNull
    @Override
    protected InfoView createViewInstance(@NonNull ThemedReactContext themedReactContext) {
        return new InfoView(themedReactContext);
    }

    // 提供给js调用
    @ReactProp(name = "avatar")
    public void setAvatar(InfoView view, String url) {
        view.setAvatar(url);
    }

    @ReactProp(name = "desc")
    // 提供给js调用
    public void setDesc(InfoView view, String desc) {
        view.setDesc(desc);
    }

    @Nullable
    @Override
    public Map getExportedCustomBubblingEventTypeConstants() {
        return MapBuilder.builder()
                .put("onShapeChange"
                        , MapBuilder.of(
                                "phasedRegistrationNames"
                                , MapBuilder.of("bubbled", "onShapeChange")
                        )).build();
    }

    // 注册原生哪些事件支持被js react调用
    @Nullable
    @Override
    public Map<String, Integer> getCommandsMap() {
        return MapBuilder.of("setShape", SET_SHAPE_CODE);
    }

    // 原生接收来自react js的调用并处理
    @Override
    public void receiveCommand(@NonNull InfoView root, String commandId, @Nullable ReadableArray args) {
        Log.d("test--","receiveCommand:"+commandId);
        int command = Integer.parseInt(commandId);
        if (command == SET_SHAPE_CODE) {
            if (args != null && args.size() > 0) {
                String shape = args.getString(0);
                Log.d("test--","receiveCommand SET_SHAPE_CODE:"+shape);
                root.setShape(shape);
            }
        } else {
            super.receiveCommand(root, commandId, args);
        }
    }

    public static final int SET_SHAPE_CODE = 100;
}
