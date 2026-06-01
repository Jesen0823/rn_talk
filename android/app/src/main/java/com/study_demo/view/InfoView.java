package com.rn_talk.view;

import android.content.Context;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import com.bumptech.glide.Glide;
import com.bumptech.glide.load.resource.bitmap.CircleCrop;
import com.bumptech.glide.load.resource.bitmap.RoundedCorners;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.uimanager.events.RCTEventEmitter;
import com.rn_talk.R;

public class InfoView extends LinearLayout {
    private ImageView avatarImg;
    private TextView nameTv;
    private TextView descTv;
    private TextView changeShapeTv;
    private String shape = "circle";
    private String avatarUrl;

    public InfoView(Context context) {
        super(context);
        initView();
    }

    private void initView() {
        View view = LayoutInflater.from(getContext()).inflate(R.layout.layout_info_view, null);

        avatarImg = view.findViewById(R.id.img_avatar);
        nameTv = view.findViewById(R.id.txt_name);
        descTv = view.findViewById(R.id.txt_desc);
        changeShapeTv = view.findViewById(R.id.change_shape);

        changeShapeTv.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (shape == "circle") {
                    shape = "round";
                } else {
                    shape = "circle";
                }
                Glide.with(getContext())
                        .load(avatarUrl)
                        .placeholder(R.drawable.aratar_default)
                        .transform(shape == "circle" ? new CircleCrop() : new RoundedCorners(40))
                        .into(avatarImg);

                // 将行为的回调通知react js层
                WritableMap params = Arguments.createMap();
                params.putString("shape",shape);
                ReactContext reactContext = (ReactContext) getContext();
                reactContext.getJSModule(RCTEventEmitter.class).receiveEvent(getId(),"onShapeChange",params);
            }
        });

        LayoutParams params = new LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT);
        addView(view, params);
    }

    public void setAvatar(String url) {
        avatarUrl = url;
        Glide.with(this)
                .load(url)
                .transform(new CircleCrop())
                .placeholder(R.drawable.aratar_default)
                .into(avatarImg);
    }

    public void setDesc(String desc) {
        descTv.setText(desc);
    }

    public void setShape(String shape){
        Log.d("test--","setShape:"+shape);
        this.shape = shape;
        Glide.with(getContext())
                .load(avatarUrl)
                .placeholder(R.drawable.aratar_default)
                .transform(shape == "circle" ? new CircleCrop() : new RoundedCorners(40))
                .into(avatarImg);
    }
}
