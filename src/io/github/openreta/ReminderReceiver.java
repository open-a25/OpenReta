package io.github.openreta;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        int id = intent.getIntExtra("id", 1);
        String title = intent.getStringExtra("title");
        String text = intent.getStringExtra("text");
        context.getSharedPreferences("reminders", Context.MODE_PRIVATE).edit().remove(String.valueOf(id)).apply();
        Reminders.show(context, id, title == null ? "OpenReta" : title, text == null ? "" : text);
    }
}
