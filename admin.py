# admin/panel.py
import flet as ft
from flet import *
import sqlite3
from datetime import datetime


class AdminPanel:
    def __init__(self):
        self.current_user = None

    def main(self, page: ft.Page):
        self.page = page
        self.setup_admin_ui()

    def setup_admin_ui(self):
        self.page.title = "MelodyHub Admin"
        self.page.theme_mode = ft.ThemeMode.DARK
        self.page.bgcolor = "#0a0a0a"

        # Проверка прав администратора
        if not self.check_admin_permissions():
            self.show_login_screen()
            return

        self.show_admin_dashboard()

    def show_admin_dashboard(self):
        tabs = ft.Tabs(
            selected_index=0,
            tabs=[
                ft.Tab(text="Статистика", icon=ft.icons.ANALYTICS),
                ft.Tab(text="Пользователи", icon=ft.icons.PEOPLE),
                ft.Tab(text="Треки", icon=ft.icons.MUSIC_NOTE),
                ft.Tab(text="Модерация", icon=ft.icons.SECURITY),
                ft.Tab(text="CRM", icon=ft.icons.SUPPORT_AGENT),
                ft.Tab(text="Сервера", icon=ft.icons.COMPUTER),
            ],
            expand=True
        )

        self.page.add(tabs)

    def create_stats_dashboard(self):
        stats = self.get_system_stats()

        return ft.Container(
            padding=20,
            content=ft.Column([
                ft.Text("Общая статистика", size=28, weight=ft.FontWeight.BOLD),

                ft.Row([
                    self.create_stat_card("Всего пользователей", stats['total_users'], ft.icons.PEOPLE, "#1db954"),
                    self.create_stat_card("Онлайн сейчас", stats['online_now'], ft.icons.ONLINE_PREDICTION, "#45b7d1"),
                    self.create_stat_card("Всего треков", stats['total_tracks'], ft.icons.MUSIC_NOTE, "#ff6b6b"),
                    self.create_stat_card("Активных чатов", stats['active_chats'], ft.icons.CHAT, "#4ecdc4"),
                ]),

                ft.Row([
                    ft.Container(
                        expand=1,
                        height=300,
                        bgcolor="#1a1a1a",
                        padding=15,
                        border_radius=10,
                        content=ft.Column([
                            ft.Text("Распределение по платформам", size=18, weight=ft.FontWeight.BOLD),
                            ft.PieChart()
                        ])
                    ),

                    ft.Container(
                        expand=1,
                        height=300,
                        bgcolor="#1a1a1a",
                        padding=15,
                        border_radius=10,
                        content=ft.Column([
                            ft.Text("Нагрузка серверов", size=18, weight=ft.FontWeight.BOLD),
                            ft.BarChart()
                        ])
                    )
                ])
            ])
        )


if __name__ == "__main__":
    admin = AdminPanel()
    ft.app(target=admin.main)