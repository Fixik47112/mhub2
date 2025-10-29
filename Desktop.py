# desktop/main.py
import flet as ft
from flet import *
import sys
import os


class DesktopMusicApp:
    def __init__(self):
        self.window_width = 1200
        self.window_height = 800

    def main(self, page: ft.Page):
        page.title = "MelodyHub Desktop"
        page.window.width = self.window_width
        page.window.height = self.window_height
        page.window.min_width = 800
        page.window.min_height = 600

        # Темная тема
        page.theme = ft.Theme(
            color_scheme=ft.ColorScheme(
                primary="#1db954",
                on_primary="#000000",
                surface="#0f0f0f",
                on_surface="#ffffff",
                background="#0a0a0a"
            )
        )

        # Загрузка основного интерфейса
        self.load_main_interface(page)

    def load_main_interface(self, page):
        # Боковая панель
        sidebar = ft.Container(
            width=250,
            bgcolor="#1a1a1a",
            padding=15,
            content=ft.Column([
                ft.Image(src="assets/logo.png", width=120, height=120),
                ft.Divider(color=ft.colors.GREY_800),
                ft.ListTile(
                    title=ft.Text("Главная"),
                    leading=ft.Icon(ft.icons.HOME),
                    on_click=lambda _: self.show_home()
                ),
                ft.ListTile(
                    title=ft.Text("Поиск"),
                    leading=ft.Icon(ft.icons.SEARCH),
                    on_click=lambda _: self.show_search()
                ),
                ft.ListTile(
                    title=ft.Text("Моя медиатека"),
                    leading=ft.Icon(ft.icons.LIBRARY_MUSIC),
                    on_click=lambda _: self.show_library()
                ),
                ft.ExpansionTile(
                    title=ft.Text("Плейлисты"),
                    leading=ft.Icon(ft.icons.PLAYLIST_PLAY),
                    controls=[
                        ft.ListTile(title=ft.Text("Созданные мной")),
                        ft.ListTile(title=ft.Text("Избранные")),
                    ]
                ),
                ft.ListTile(
                    title=ft.Text("Чаты"),
                    leading=ft.Icon(ft.icons.CHAT),
                    on_click=lambda _: self.show_chats()
                ),
            ], spacing=0)
        )

        # Основной контент
        self.content_area = ft.Container(expand=True, content=ft.Column())

        page.add(
            ft.Row([sidebar, self.content_area], expand=True)
        )

        self.show_home()


# Сборка в EXE
if __name__ == "__main__":
    app = DesktopMusicApp()
    ft.app(target=app.main)